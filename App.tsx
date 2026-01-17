
import React, { useState, useRef } from 'react';
import Layout from './components/Layout';
import TravelAgent from './components/TravelAgent';
import { PROVINCES } from './constants';
import { Province, UserShare } from './types';
import { 
  Calendar, 
  Info, 
  MapPin, 
  Camera, 
  ChevronRight, 
  Utensils, 
  Gift,
  ArrowLeft,
  MessageSquare,
  Clock,
  Navigation,
  Compass,
  Heart,
  Share2,
  PlusCircle,
  MoreHorizontal,
  X,
  Upload,
  CheckCircle2,
  Image as ImageIcon,
  Star,
  Maximize2
} from 'lucide-react';

// Main Application component that handles routing between views
const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProvince, setSelectedProvince] = useState<Province | null>(null);
  
  // Community State
  const [userShares, setUserShares] = useState<UserShare[]>([]);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Ratings State
  const [attractionRatings, setAttractionRatings] = useState<Record<string, number>>({});

  // Lightbox State
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Form State
  const [formTitle, setFormTitle] = useState('');
  const [formLocation, setFormLocation] = useState('');
  const [formDescription, setFormDescription] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadPreview(reader.result as string);
        setIsUploadModalOpen(true); // Automatically open modal when a file is selected
      };
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setUploadPreview(null);
    setFormTitle('');
    setFormLocation('');
    setFormDescription('');
    setIsUploadModalOpen(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadPreview || !formTitle || !formLocation || !formDescription) return;

    setUploading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const newShare: UserShare = {
        id: Date.now().toString(),
        userName: 'International Explorer', // In a real app, this would be the logged-in user
        userAvatar: 'https://i.pravatar.cc/150?u=current_user',
        location: formLocation,
        title: formTitle,
        description: formDescription,
        image: uploadPreview,
        likes: 0,
        comments: 0,
        tags: ['#NewDiscovery', '#ChinaTravel'],
        timestamp: 'Just now'
      };

      setUserShares([newShare, ...userShares]);
      setUploading(false);
      resetForm();
    }, 1500);
  };

  const handleShareAttraction = async (attractionName: string, provinceName: string) => {
    const shareData = {
      title: `${attractionName} - Discover China`,
      text: `Check out this amazing place: ${attractionName} in ${provinceName}! Travel to China with Casey.`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
        alert('Share link copied to clipboard!');
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  const handleRateAttraction = (id: string, rating: number) => {
    setAttractionRatings(prev => ({ ...prev, [id]: rating }));
  };

  // Home view rendering logic
  const renderHome = (): React.ReactNode => (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=2400&auto=format&fit=crop" 
            alt="The Great Wall of China" 
            className="w-full h-full object-cover brightness-[0.75] scale-105 animate-[pulse_10s_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-slate-50/10" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl">
          <div className="mb-4 inline-block px-4 py-1.5 bg-red-600/90 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-[0.3em] rounded-full animate-in slide-in-from-top-4 duration-1000">
            Welcome to China Travel Casey
          </div>
          <h2 className="text-6xl md:text-8xl font-serif text-white mb-8 drop-shadow-2xl leading-[1.1] animate-in slide-in-from-bottom-8 duration-1000 delay-200">
            Behold the <span className="italic text-red-500">Majesty</span> of the Great Wall
          </h2>
          <p className="text-xl md:text-2xl text-white/95 mb-12 max-w-3xl mx-auto font-light leading-relaxed drop-shadow-md animate-in fade-in duration-1000 delay-500">
            From the stone bastions of the North to the silk-woven cities of the South, explore a land of infinite wonders.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 animate-in slide-in-from-bottom-4 duration-1000 delay-700">
            <button 
              onClick={() => setActiveTab('explore')}
              className="group bg-red-600 hover:bg-red-700 text-white px-10 py-5 rounded-full font-bold text-lg transition-all shadow-2xl hover:shadow-red-900/40 w-full md:w-auto flex items-center justify-center"
            >
              Start Exploring <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => setActiveTab('community')}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-5 rounded-full font-bold text-lg transition-all w-full md:w-auto"
            >
              Community Shares
            </button>
          </div>
        </div>
      </section>

      {/* Featured Provinces Highlights */}
      <section className="max-w-7xl mx-auto py-24 px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h3 className="text-red-600 font-bold uppercase tracking-widest text-sm mb-3">Region Highlights</h3>
            <h2 className="text-5xl font-serif text-slate-900">Journey Through China</h2>
          </div>
          <button onClick={() => setActiveTab('explore')} className="text-red-600 font-bold flex items-center hover:translate-x-1 transition-transform">
            Browse All Regions <ChevronRight size={22} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {PROVINCES.map(province => (
            <div 
              key={province.id}
              onClick={() => {
                setSelectedProvince(province);
                setActiveTab('province-detail');
                window.scrollTo(0, 0);
              }}
              className="group cursor-pointer bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100"
            >
              <div className="h-72 overflow-hidden relative">
                <img 
                  src={province.bannerImage} 
                  alt={province.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h4 className="text-2xl font-bold mb-1">{province.name}</h4>
                  <div className="flex items-center text-white/70 text-xs font-semibold uppercase tracking-wider">
                    <MapPin size={12} className="mr-1" /> {province.cities.length} Cities
                  </div>
                </div>
              </div>
              <div className="p-8">
                <p className="text-slate-500 line-clamp-2 text-sm leading-relaxed mb-6 font-medium">
                  {province.summary}
                </p>
                <div className="flex items-center text-red-600 font-bold text-sm group-hover:underline decoration-2 underline-offset-4">
                  View Detail <ChevronRight size={16} className="ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  // Travelers / Community rendering logic
  const renderCommunity = (): React.ReactNode => (
    <div className="max-w-4xl mx-auto py-12 px-4 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-4xl font-serif text-slate-900 mb-2">Traveler Shares</h2>
          <p className="text-slate-500">Real stories from explorers around the globe.</p>
        </div>
      </div>

      {/* Prominent Quick Share / Upload Photo Section */}
      <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 mb-12 flex flex-col sm:flex-row items-center gap-6">
        <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center shrink-0">
          <img src="https://i.pravatar.cc/150?u=current_user" alt="You" className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
        </div>
        <div className="flex-1 w-full text-center sm:text-left">
          <h3 className="text-lg font-bold text-slate-800 mb-1">Capture your China adventure?</h3>
          <p className="text-sm text-slate-500">Share your breathtaking shots with the community.</p>
        </div>
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-xl shadow-red-200 group"
        >
          <Camera size={20} className="group-hover:rotate-12 transition-transform" />
          <span>Upload Photo</span>
        </button>
      </div>

      {/* Community Feed */}
      <div className="space-y-12">
        {/* User Uploads (Dynamic) */}
        {userShares.map((share) => (
          <div key={share.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-500 animate-in zoom-in-95 duration-500">
            <div className="p-5 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
                  <img src={share.userAvatar} alt={share.userName} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{share.userName}</h4>
                  <p className="text-[10px] text-slate-400 font-bold flex items-center uppercase tracking-widest">
                    <MapPin size={10} className="mr-1 text-red-600" /> {share.location} • {share.timestamp}
                  </p>
                </div>
              </div>
              <button className="text-slate-400 hover:text-slate-600">
                <MoreHorizontal size={20} />
              </button>
            </div>
            <div className="aspect-video relative overflow-hidden bg-slate-100">
              <img src={share.image} alt={share.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <button className="flex items-center space-x-1.5 text-slate-600 hover:text-red-600 transition-colors">
                    <Heart size={22} />
                    <span className="text-xs font-bold">{share.likes}</span>
                  </button>
                  <button className="flex items-center space-x-1.5 text-slate-600 hover:text-blue-600 transition-colors">
                    <MessageSquare size={22} />
                    <span className="text-xs font-bold">{share.comments}</span>
                  </button>
                  <button 
                    onClick={() => handleShareAttraction(share.title, share.location)}
                    className="text-slate-600 hover:text-green-600 transition-colors"
                  >
                    <Share2 size={22} />
                  </button>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{share.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-4">{share.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {share.tags.map(tag => (
                  <span key={tag} className="bg-slate-100 text-slate-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Featured Shares (Static from constants) */}
        {PROVINCES.map((province) => {
          const topCity = province.cities[0];
          const shares = topCity.attractions.slice(0, 2);

          return shares.map((attr, aIdx) => (
            <div key={`${province.id}-${attr.id}`} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-500">
              {/* Post Header */}
              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
                    <img 
                      src={`https://i.pravatar.cc/150?u=${attr.photographer}`} 
                      alt={attr.photographer} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{attr.photographer}</h4>
                    <p className="text-[10px] text-slate-400 font-bold flex items-center uppercase tracking-widest">
                      <MapPin size={10} className="mr-1 text-red-600" /> {topCity.name}, {province.name}
                    </p>
                  </div>
                </div>
                <button className="text-slate-400 hover:text-slate-600">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              {/* Post Image */}
              <div className="aspect-video relative overflow-hidden bg-slate-100">
                <img 
                  src={attr.image} 
                  alt={attr.name} 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Post Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-1.5 text-slate-600 hover:text-red-600 transition-colors">
                      <Heart size={22} />
                      <span className="text-xs font-bold">{Math.floor(Math.random() * 1000) + 100}</span>
                    </button>
                    <button className="flex items-center space-x-1.5 text-slate-600 hover:text-blue-600 transition-colors">
                      <MessageSquare size={22} />
                      <span className="text-xs font-bold">{Math.floor(Math.random() * 50) + 5}</span>
                    </button>
                    <button 
                      onClick={() => handleShareAttraction(attr.name, province.name)}
                      className="text-slate-600 hover:text-green-600 transition-colors"
                    >
                      <Share2 size={22} />
                    </button>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-3">{attr.name}</h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  {aIdx === 0 
                    ? `I was absolutely blown away by the beauty of ${attr.name}. If you're visiting ${province.name}, you simply cannot miss this spot. The atmosphere is surreal and the photo opportunities are endless!`
                    : `My trip to ${topCity.name} wouldn't be complete without seeing ${attr.name}. Pro tip: Get here early during the golden hour to beat the crowds and see the light hitting the structures just right.`
                  }
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">#ChinaTravel</span>
                  <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">#{province.name}</span>
                  <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">#ExploreTheEast</span>
                </div>
              </div>
            </div>
          ));
        })}
      </div>

      {/* Hidden File Input for Triggering from Button */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
        accept="image/*"
      />

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={resetForm} />
          <div className="relative bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-3xl font-serif text-slate-900">Finalize Your Post</h3>
                <button onClick={resetForm} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handlePostSubmit} className="space-y-6">
                {/* Image Upload Area */}
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="relative aspect-video rounded-3xl border-2 border-dashed border-red-600 bg-red-50 transition-all cursor-pointer flex flex-col items-center justify-center overflow-hidden"
                >
                  {uploadPreview ? (
                    <>
                      <img src={uploadPreview} alt="Preview" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="bg-white/90 backdrop-blur-sm text-slate-900 px-4 py-2 rounded-full font-bold text-sm shadow-lg">Change Photo</div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center p-8">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                        <Camera size={32} className="text-red-600" />
                      </div>
                      <p className="text-slate-900 font-bold text-lg mb-1">Click to Upload Photo</p>
                      <p className="text-slate-500 text-sm">SVG, PNG, JPG or GIF (max. 5MB)</p>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Adventure Title</label>
                    <input 
                      type="text" 
                      required
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                      placeholder="e.g. Sunset at the Forbidden City"
                      className="w-full bg-slate-50 border-slate-100 rounded-2xl px-5 py-4 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-red-500 focus:bg-white transition-all outline-none font-medium"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Location</label>
                      <div className="relative">
                        <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-red-500" />
                        <input 
                          type="text" 
                          required
                          value={formLocation}
                          onChange={(e) => setFormLocation(e.target.value)}
                          placeholder="City, Province"
                          className="w-full bg-slate-50 border-slate-100 rounded-2xl pl-12 pr-5 py-4 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-red-500 focus:bg-white transition-all outline-none font-medium"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Tags</label>
                      <input 
                        type="text" 
                        placeholder="#Nature #Cityscape"
                        className="w-full bg-slate-50 border-slate-100 rounded-2xl px-5 py-4 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-red-500 focus:bg-white transition-all outline-none font-medium"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Tell Your Story</label>
                    <textarea 
                      required
                      rows={4}
                      value={formDescription}
                      onChange={(e) => setFormDescription(e.target.value)}
                      placeholder="What made this experience unforgettable? Any tips for other travelers?"
                      className="w-full bg-slate-50 border-slate-100 rounded-2xl px-5 py-4 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-red-500 focus:bg-white transition-all outline-none font-medium resize-none"
                    ></textarea>
                  </div>
                </div>

                <div className="pt-4 flex items-center space-x-4">
                  <button 
                    type="button"
                    onClick={resetForm}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 py-4 rounded-2xl font-bold transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    disabled={uploading || !uploadPreview}
                    className="flex-[2] bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white py-4 rounded-2xl font-bold transition-all shadow-xl shadow-red-200 flex items-center justify-center space-x-2"
                  >
                    {uploading ? (
                      <>
                        <Clock size={20} className="animate-spin" />
                        <span>Publishing...</span>
                      </>
                    ) : (
                      <>
                        <Upload size={20} />
                        <span>Share Experience</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Explore view rendering logic
  const renderExplore = (): React.ReactNode => (
    <div className="max-w-7xl mx-auto py-20 px-4 animate-in slide-in-from-right-10 duration-500">
      <div className="text-center mb-16">
        <h3 className="text-red-600 font-bold uppercase tracking-widest text-sm mb-4">Curated Experiences</h3>
        <h2 className="text-5xl font-serif text-slate-900">The Ultimate China Directory</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROVINCES.map(province => (
          <div 
            key={province.id}
            onClick={() => {
              setSelectedProvince(province);
              setActiveTab('province-detail');
              window.scrollTo(0, 0);
            }}
            className="group cursor-pointer bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-slate-100"
          >
            <div className="h-64 overflow-hidden relative">
              <img 
                src={province.bannerImage} 
                alt={province.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h4 className="text-2xl font-bold">{province.name}</h4>
              </div>
            </div>
            <div className="p-6">
              <p className="text-slate-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                {province.summary}
              </p>
              <div className="flex items-center text-red-600 font-bold text-sm">
                Explore Highlights <ChevronRight size={16} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Province Detail rendering logic
  const renderProvinceDetail = (): React.ReactNode => {
    if (!selectedProvince) return null;
    
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
        <div className="relative h-[70vh]">
          <img src={selectedProvince.bannerImage} alt={selectedProvince.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 flex items-center justify-center">
            <h2 className="text-7xl font-serif text-white drop-shadow-2xl">{selectedProvince.name}</h2>
          </div>
          <button 
            onClick={() => setActiveTab('explore')}
            className="absolute top-8 left-8 bg-white/20 backdrop-blur-md text-white p-4 rounded-full hover:bg-white/40 transition-all shadow-xl"
          >
            <ArrowLeft size={28} />
          </button>
        </div>
        
        <div className="max-w-6xl mx-auto py-20 px-4">
          <div className="mb-24 text-center max-w-4xl mx-auto">
            <h3 className="text-sm font-bold text-red-600 uppercase tracking-[0.3em] mb-4">Discover the Region</h3>
            <h4 className="text-4xl font-serif text-slate-900 mb-8 leading-tight">Historical Heritage & Natural Majesty</h4>
            <p className="text-slate-600 leading-relaxed text-xl font-light italic">{selectedProvince.longDescription}</p>
          </div>

          {/* Photo Gallery Section */}
          {selectedProvince.gallery && selectedProvince.gallery.length > 0 && (
            <div className="mb-32">
              <h5 className="text-3xl font-serif text-slate-900 mb-10 flex items-center">
                <ImageIcon className="mr-3 text-red-600" size={32} /> Curated Gallery
              </h5>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {selectedProvince.gallery.map((img, i) => (
                  <div 
                    key={i} 
                    className="relative group aspect-square rounded-[2rem] overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all"
                    onClick={() => setLightboxImage(img)}
                  >
                    <img src={img} alt={`${selectedProvince.name} Gallery ${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="bg-white/90 backdrop-blur-sm p-4 rounded-full text-slate-900 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                        <Maximize2 size={20} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-40">
            {selectedProvince.cities.map(city => (
              <div key={city.id} className="pt-20 border-t border-slate-100">
                <div className="flex flex-col lg:flex-row gap-20">
                  <div className="flex-1 lg:sticky lg:top-32 self-start">
                    <div className="flex items-center space-x-3 text-red-600 font-bold mb-6">
                      <div className="w-10 h-1 bg-red-600 rounded-full" />
                      <span className="uppercase tracking-widest text-xs">Principal Destination</span>
                    </div>
                    <h4 className="text-5xl font-serif text-slate-900 mb-8">{city.name}</h4>
                    <p className="text-slate-600 text-lg mb-12 leading-relaxed font-medium">{city.description}</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                      <div className="bg-slate-50 border border-slate-100 p-6 rounded-[2rem] flex items-start space-x-5">
                        <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center shrink-0">
                          <Calendar className="text-red-600" size={24} />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Peak Season</p>
                          <p className="text-base font-bold text-slate-800">{city.bestTime}</p>
                        </div>
                      </div>
                      <div className="bg-slate-50 border border-slate-100 p-6 rounded-[2rem] flex items-start space-x-5">
                        <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center shrink-0">
                          <Info className="text-blue-600" size={24} />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Essentials</p>
                          <p className="text-base font-bold text-slate-800">{city.essentials.join(', ')}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-12">
                      <h5 className="text-2xl font-serif text-slate-900 mb-8 flex items-center">
                        <Navigation className="mr-3 text-red-600" size={24} /> Journey Map
                      </h5>
                      <div className="relative pl-10 space-y-12">
                        <div className="absolute left-[1.125rem] top-3 bottom-3 w-0.5 bg-gradient-to-b from-red-600 via-slate-200 to-transparent" />
                        {city.itinerary.map((item, index) => (
                          <div key={index} className="relative group">
                            <div className="absolute -left-[1.625rem] top-2 w-5 h-5 rounded-full bg-white border-4 border-red-600 z-10 transition-transform group-hover:scale-125" />
                            <div className="bg-white p-7 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                              <div className="flex items-center justify-between mb-4">
                                <span className="bg-red-50 text-red-600 text-xs font-black px-4 py-1 rounded-full uppercase tracking-widest">Day {item.day}</span>
                                <div className="flex items-center space-x-5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em]">
                                  <span className="flex items-center bg-slate-50 px-3 py-1 rounded-lg"><Navigation size={12} className="mr-1.5 text-red-500" /> {item.distance}</span>
                                  <span className="flex items-center bg-slate-50 px-3 py-1 rounded-lg"><Clock size={12} className="mr-1.5 text-blue-500" /> {item.duration}</span>
                                </div>
                              </div>
                              <p className="text-slate-800 text-lg font-bold leading-snug">{item.activity}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-[1.2]">
                    <h5 className="text-3xl font-serif text-slate-900 mb-10 flex items-center">
                      <Camera className="mr-3 text-red-600" size={32} /> Visual Landscapes
                    </h5>
                    
                    {/* Masonry Grid Layout for Attractions */}
                    <div className="columns-1 sm:columns-2 gap-8 space-y-8">
                      {city.attractions.map(attr => (
                        <div key={attr.id} className="break-inside-avoid group relative rounded-[3rem] overflow-hidden shadow-sm border border-slate-100 bg-white hover:shadow-2xl transition-all duration-500">
                          <div className="relative overflow-hidden aspect-[4/5]">
                            <img 
                              src={attr.image} 
                              alt={attr.name} 
                              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                            />
                            {/* Overlay share button */}
                            <div className="absolute top-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleShareAttraction(attr.name, selectedProvince!.name);
                                }}
                                className="bg-white/90 backdrop-blur-md p-4 rounded-full text-slate-900 shadow-2xl hover:bg-red-600 hover:text-white transition-all transform active:scale-90"
                                title="Share this attraction"
                              >
                                <Share2 size={20} />
                              </button>
                            </div>
                          </div>
                          
                          {/* Caption Area - Prominent Name, Rating, and Photographer Credit */}
                          <div className="p-8">
                            <div className="mb-4">
                              <h6 className="text-2xl font-serif text-slate-900 leading-tight mb-2 group-hover:text-red-600 transition-colors">{attr.name}</h6>
                              
                              {/* Interactive Star Rating */}
                              <div className="flex items-center space-x-1 mb-4">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <button
                                    key={star}
                                    onClick={() => handleRateAttraction(attr.id, star)}
                                    className="focus:outline-none transition-transform active:scale-90"
                                  >
                                    <Star 
                                      size={18} 
                                      className={`${
                                        star <= (attractionRatings[attr.id] || 0)
                                          ? 'text-amber-400 fill-amber-400'
                                          : 'text-slate-200 hover:text-amber-200'
                                      } transition-colors duration-200`}
                                    />
                                  </button>
                                ))}
                                {(attractionRatings[attr.id] || 0) > 0 && (
                                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">
                                    {attractionRatings[attr.id]}/5
                                  </span>
                                )}
                              </div>

                              <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 font-medium">
                                {attr.description}
                              </p>
                            </div>

                            <div className="flex items-center justify-between pt-6 border-t border-slate-50 mt-4">
                              <div className="flex items-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                                <Camera size={14} className="mr-2 text-red-600" />
                                <span>Curated by {attr.photographer}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-20 grid grid-cols-1 gap-10">
                       <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100">
                          <h5 className="flex items-center text-2xl font-serif text-slate-900 mb-8">
                            <Utensils size={28} className="mr-4 text-red-600" /> Gastronomic Signature
                          </h5>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                            {city.mustTryFoods.map(food => (
                              <div key={food.id} className="flex flex-col group cursor-pointer">
                                <div className="aspect-video w-full rounded-[2rem] overflow-hidden mb-5 border border-slate-100 shadow-sm">
                                  <img src={food.image} alt={food.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                </div>
                                <div>
                                  <p className="text-lg font-bold text-slate-900 mb-1 group-hover:text-red-600 transition-colors">{food.name}</p>
                                  <p className="text-sm text-slate-500 leading-relaxed italic">{food.description}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                       </div>
                       
                       <div className="bg-slate-900 p-10 rounded-[3rem] shadow-2xl text-white">
                          <h5 className="flex items-center text-2xl font-serif mb-8">
                            <Gift size={28} className="mr-4 text-red-400" /> Cultural Treasures
                          </h5>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {city.souvenirs.map(item => (
                              <div key={item.id} className="group p-6 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                                <span className="font-serif text-xl text-red-400 block mb-2">{item.name}</span>
                                <span className="text-sm text-slate-400 leading-relaxed block">{item.description}</span>
                              </div>
                            ))}
                          </div>
                       </div>

                       <div className="bg-red-50 p-10 rounded-[3rem] border border-red-100 relative overflow-hidden">
                          <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-100/50 rounded-full blur-3xl" />
                          <h5 className="flex items-center text-2xl font-serif text-red-900 mb-8 relative z-10">
                            <MessageSquare size={28} className="mr-4 text-red-600" /> Local Etiquette & Tips
                          </h5>
                          <ul className="space-y-6 relative z-10">
                            {city.culturalTips.map((tip, i) => (
                              <li key={i} className="text-base text-red-800 flex items-start group">
                                <div className="w-8 h-8 rounded-2xl bg-red-600 text-white flex items-center justify-center text-sm font-black mr-5 shrink-0 shadow-lg shadow-red-200 group-hover:scale-110 transition-transform">
                                  {i + 1}
                                </div>
                                <p className="font-bold pt-1">{tip}</p>
                              </li>
                            ))}
                          </ul>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'home' && renderHome()}
      {activeTab === 'explore' && renderExplore()}
      {activeTab === 'community' && renderCommunity()}
      {activeTab === 'province-detail' && renderProvinceDetail()}
      
      {activeTab === 'planner' && (
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center px-4">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <Compass size={40} className="text-slate-300 animate-pulse" />
            </div>
            <h2 className="text-3xl font-serif mb-4">Coming Soon</h2>
            <p className="text-slate-500 max-w-sm mx-auto leading-relaxed">Our team of explorers is currently documenting this feature. We appreciate your patience!</p>
            <button 
              onClick={() => setActiveTab('home')} 
              className="mt-8 bg-red-600 text-white px-10 py-4 rounded-full font-bold shadow-xl shadow-red-200 hover:bg-red-700 transition-all"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-[110] bg-black/95 flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={() => setLightboxImage(null)}
        >
          <button 
            className="absolute top-8 right-8 text-white hover:text-red-500 transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <X size={40} />
          </button>
          <img 
            src={lightboxImage} 
            alt="Large view" 
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-300" 
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <TravelAgent />
    </Layout>
  );
};

export default App;
