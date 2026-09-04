import { useState, useEffect } from 'react';
import { api } from '../../lib/api';
import { Reveal } from '../ui/Reveal';
import { getValidImageUrl, FALLBACK_IMAGE } from '../../lib/imageUtils';
import { YatrenMap } from '../map/YatrenMap';

export interface DestinationDetailsPageProps {
  onNavigate: (href: string) => void
  id?: string
}

// Haversine distance in km
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

export function DestinationDetailsPage({ id, onNavigate }: DestinationDetailsPageProps) {
  const [activeTab, setActiveTab] = useState('Overview')
  
  // Data states
  const [destination, setDestination] = useState<any>(null);
  const [heroImage, setHeroImage] = useState<string>("");
  const [relatedDestinations, setRelatedDestinations] = useState<any[]>([]);
  const [weather, setWeather] = useState<any>(null);
  
  // UI states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showDirections, setShowDirections] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Trip states
  const [showTripModal, setShowTripModal] = useState(false);
  const [userTrips, setUserTrips] = useState<any[]>([]);
  const [addingToTrip, setAddingToTrip] = useState<string | null>(null);
  
  // Reviews state
  const [reviews, setReviews] = useState<any[]>([]);
  const [averageRating, setAverageRating] = useState<string>("0.0");
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    if (id) {
      const fetchData = async () => {
        setLoading(true);
        try {
          const { supabase } = await import('../../lib/supabase');
          
          const { data: { session } } = await supabase.auth.getSession();
          if (session) setCurrentUser(session.user);
          
          // 1. Fetch main destination
          const { data, error: destError } = await supabase.from('Yatren').select('*').eq('id', id).single();
          
          if (destError || !data) {
            setError("Destination not found.");
            setLoading(false);
            return;
          }

          setDestination(data);
          setHeroImage(getValidImageUrl(data));
          
          // 2. Fetch nearby destinations based on coordinates, fallback to district
          if (data.latitude && data.longitude) {
            const { data: allData } = await supabase
              .from('Yatren')
              .select('*')
              .not('latitude', 'is', null)
              .not('longitude', 'is', null)
              .neq('id', data.id);
            
            if (allData) {
              const currentLat = parseFloat(data.latitude);
              const currentLng = parseFloat(data.longitude);
              
              const withDistance = allData.map(d => ({
                ...d,
                distance: calculateDistance(currentLat, currentLng, parseFloat(d.latitude), parseFloat(d.longitude))
              }));
              
              // Sort by closest first and take top 2
              withDistance.sort((a, b) => a.distance - b.distance);
              setRelatedDestinations(withDistance.slice(0, 2));
            }
          } else if (data.district) {
            const { data: relatedData } = await supabase
              .from('Yatren')
              .select('*')
              .eq('district', data.district)
              .neq('id', data.id)
              .limit(2);
            if (relatedData) setRelatedDestinations(relatedData);
          }

          // 3. Fetch weather if coordinates exist
          if (data.latitude && data.longitude) {
            try {
              const weatherData = await api.get(`/environment/weather/current?lat=${data.latitude}&lng=${data.longitude}`);
              setWeather(weatherData);
            } catch (wErr) {
              console.warn("Weather API failed");
            }
          }

          // 4. Check if favorited
          if (session) {
            try {
              const { data: favData } = await supabase
                .from('favorites')
                .select('id')
                .eq('user_id', session.user.id)
                .in('target_type', ['DESTINATION', 'Destination'])
                .eq('destination_id', data.id)
                .maybeSingle();
              
              if (favData) setIsSaved(true);
            } catch (favErr) {
              // Ignore
            }
          }

          // 5. Fetch Reviews
          try {
            const { data: reviewsData } = await supabase
              .from('reviews')
              .select(`
                id, rating, comment, created_at, reviewer_id,
                profiles ( full_name )
              `)
              .in('target_type', ['DESTINATION', 'Destination'])
              .eq('target_id', data.id)
              .order('created_at', { ascending: false });

            if (reviewsData) {
              setReviews(reviewsData);
              if (reviewsData.length > 0) {
                const sum = reviewsData.reduce((acc, r) => acc + r.rating, 0);
                setAverageRating((sum / reviewsData.length).toFixed(1));
              }
            }
          } catch (revErr) {
            console.warn("Failed to fetch reviews");
          }
          
        } catch (err) {
          console.error("Failed to fetch destination data", err);
          setError("An unexpected error occurred while loading the destination.");
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    } else {
      setError("No destination ID provided in the URL.");
      setLoading(false);
    }
  }, [id]);

  const handleToggleSave = async () => {
    if (isSaving || !destination) return;
    setIsSaving(true);
    try {
      const { supabase } = await import('../../lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        onNavigate('/auth');
        setIsSaving(false);
        return;
      }

      if (isSaved) {
        const { error: delErr } = await supabase
          .from('favorites')
          .delete()
          .eq('user_id', session.user.id)
          .in('target_type', ['DESTINATION', 'Destination'])
          .eq('destination_id', destination.id);
        
        if (delErr) throw delErr;
        setIsSaved(false); // Update UI after success
      } else {
        const { error: insErr } = await supabase
          .from('favorites')
          .insert({
            user_id: session.user.id,
            target_type: 'DESTINATION',
            destination_id: destination.id
          });
        
        if (insErr) throw insErr;
        setIsSaved(true); // Update UI after success
      }
    } catch (err: any) {
      console.warn("Favorite toggle failed.", err);
      alert("Unable to update favorites. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenTripModal = async () => {
    try {
      const { supabase } = await import('../../lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return alert("Please log in to add to a trip.");

      const { data, error } = await supabase
        .from('trips')
        .select('*')
        .eq('user_id', session.user.id)
        .order('start_date', { ascending: true });

      if (error) throw error;
      setUserTrips(data || []);
      setShowTripModal(true);
    } catch (err: any) {
      console.error(err);
      alert("Failed to fetch trips.");
    }
  };

  const handleAddToTrip = async (tripId: string) => {
    if (!destination) return;
    setAddingToTrip(tripId);
    try {
      const { supabase } = await import('../../lib/supabase');
      // check if already added
      const { data: existing } = await supabase
        .from('trip_destinations')
        .select('*')
        .eq('trip_id', tripId)
        .eq('destination_id', destination.id)
        .single();
      
      if (existing) {
        alert("Destination is already in this trip.");
        return;
      }

      // get current count for order_index
      const { count } = await supabase
        .from('trip_destinations')
        .select('*', { count: 'exact', head: true })
        .eq('trip_id', tripId);

      const { error } = await supabase
        .from('trip_destinations')
        .insert({
          trip_id: tripId,
          destination_id: destination.id,
          order_index: count || 0
        });

      if (error) throw error;
      alert("Successfully added to trip!");
      setShowTripModal(false);
    } catch (err: any) {
      console.error(err);
      alert("Failed to add to trip: " + err.message);
    } finally {
      setAddingToTrip(null);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: destination?.name || 'YATREN Destination',
          url: url
        });
      } catch (err) {
        console.log("Share API rejected/failed, copying to clipboard instead.");
        copyToClipboard(url);
      }
    } else {
      copyToClipboard(url);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim() || isSubmittingReview || !destination) return;
    
    setIsSubmittingReview(true);
    try {
      const { supabase } = await import('../../lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        alert("Please log in to submit a review.");
        setIsSubmittingReview(false);
        return;
      }

      if (editingReviewId) {
        const { data, error } = await supabase
          .from('reviews')
          .update({
            rating: reviewRating,
            comment: reviewText.trim()
          })
          .eq('id', editingReviewId)
          .eq('reviewer_id', session.user.id)
          .select(`id, rating, comment, created_at, reviewer_id, profiles (full_name)`)
          .single();
          
        if (error) throw error;
        
        if (data) {
          const updatedReviews = reviews.map(r => r.id === editingReviewId ? data : r);
          setReviews(updatedReviews);
          const sum = updatedReviews.reduce((acc, r) => acc + r.rating, 0);
          setAverageRating(updatedReviews.length ? (sum / updatedReviews.length).toFixed(1) : '0.0');
        }
        setEditingReviewId(null);
      } else {
        const { data, error } = await supabase
          .from('reviews')
          .insert({
            reviewer_id: session.user.id,
            target_type: 'DESTINATION',
            target_id: destination.id,
            rating: reviewRating,
            comment: reviewText.trim()
          })
          .select(`id, rating, comment, created_at, reviewer_id, profiles (full_name)`)
          .single();
          
        if (error) throw error;
        
        if (data) {
          const newReviews = [data, ...reviews];
          setReviews(newReviews);
          const sum = newReviews.reduce((acc, r) => acc + r.rating, 0);
          setAverageRating((sum / newReviews.length).toFixed(1));
        }
      }
      
      setReviewText('');
      setReviewRating(5);
    } catch (err: any) {
      console.error(err);
      if (err.code === '23505') {
        alert("You have already reviewed this destination.");
      } else {
        alert("Unable to submit your review. Please try again.");
      }
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const handleEditReviewClick = (review: any) => {
    setEditingReviewId(review.id);
    setReviewRating(review.rating);
    setReviewText(review.comment || '');
    
    // Scroll to form
    document.getElementById('Reviews')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingReviewId(null);
    setReviewRating(5);
    setReviewText('');
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    
    try {
      const { supabase } = await import('../../lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      
      const { error } = await supabase
        .from('reviews')
        .delete()
        .eq('id', reviewId)
        .eq('reviewer_id', session.user.id);
        
      if (error) throw error;
      
      const filtered = reviews.filter(r => r.id !== reviewId);
      setReviews(filtered);
      
      if (filtered.length > 0) {
        const sum = filtered.reduce((acc, r) => acc + r.rating, 0);
        setAverageRating((sum / filtered.length).toFixed(1));
      } else {
        setAverageRating('0.0');
      }
      
      if (editingReviewId === reviewId) {
        handleCancelEdit();
      }
    } catch (err) {
      console.error(err);
      alert("Unable to delete review. Please try again.");
    }
  };

  const handleGetDirections = () => {
    if (!destination?.latitude || !destination?.longitude) {
      alert("Directions are unavailable because this destination does not have a saved location.");
      return;
    }

    const destStr = `${destination.latitude},${destination.longitude}`;

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const originStr = `${position.coords.latitude},${position.coords.longitude}`;
          window.open(`https://www.google.com/maps/dir/?api=1&origin=${originStr}&destination=${destStr}`, '_blank');
        },
        (error) => {
          console.warn("Geolocation denied or failed, falling back to destination only", error);
          window.open(`https://www.google.com/maps/dir/?api=1&destination=${destStr}`, '_blank');
        },
        { timeout: 5000 }
      );
    } else {
      window.open(`https://www.google.com/maps/dir/?api=1&destination=${destStr}`, '_blank');
    }
  };

  // ----------------------------------------------------
  // Render Loading & Error States
  // ----------------------------------------------------
  
  if (loading) {
    return (
      <div className="min-h-[calc(100vh-72px)] flex flex-col items-center justify-center bg-stone-50 font-sans">
        <div className="w-12 h-12 border-4 border-stone-200 border-t-green-600 rounded-full animate-spin mb-4"></div>
        <p className="text-stone-500 font-bold">Loading destination details...</p>
      </div>
    );
  }

  if (error || !destination) {
    return (
      <div className="min-h-[calc(100vh-72px)] flex flex-col items-center justify-center bg-stone-50 font-sans p-4">
        <div className="text-5xl mb-4">🗺️</div>
        <h2 className="text-2xl font-serif text-stone-900 mb-2">{error || 'Destination not found'}</h2>
        <p className="text-stone-500 mb-6 text-center max-w-md">The destination you're looking for doesn't exist or has been removed.</p>
        <button onClick={() => onNavigate('/explore')} className="bg-green-700 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-800 transition-colors">
          Back to Explore
        </button>
      </div>
    );
  }

  const tabs = ['Overview', 'Highlights', 'Map', 'Related', 'Reviews', 'Sustainability']

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 pb-24 md:pb-0">

      {/* Global Top Bar (replaces redundant header but adds critical Back button) */}
      <div className="bg-stone-900 px-4 py-3 flex justify-between items-center border-b border-stone-800">
        <button onClick={() => onNavigate('/explore')} className="text-stone-300 hover:text-white font-medium flex items-center gap-2 text-sm transition-colors">
          <span>←</span> Back to Explore
        </button>
        <button onClick={handleShare} className="text-stone-300 hover:text-white font-medium flex items-center gap-2 text-sm transition-colors">
          {copied ? '✓ Link Copied' : '📤 Share'}
        </button>
      </div>

      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[65vh] bg-stone-900 w-full overflow-hidden flex items-end">
        <img 
          src={heroImage} 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-80" 
          alt={destination.name} 
          onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE }} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 md:pb-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-green-900/80 backdrop-blur text-white px-3 py-1.5 rounded border border-green-700/50 text-xs font-bold uppercase tracking-wider">
                ✓ Verified Destination
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-2">{destination.name}</h1>
                <p className="text-lg md:text-xl text-stone-200 font-medium">{destination.district}, {destination.state || 'Jharkhand'}</p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-stone-300 text-sm">
                <span className="flex items-center gap-1 text-white font-bold">
                  ⭐ {destination.rating || averageRating || '4.8'} 
                  <span className="font-normal text-stone-400 ml-1">({reviews.length} reviews)</span>
                </span>
                <span className="flex items-center gap-1">📍 {destination.district}</span>
                <span className="flex items-center gap-1">🌿 {destination.categories?.[0] || 'Nature'}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap md:flex-nowrap gap-3 w-full md:w-auto">
              <button 
                onClick={handleOpenTripModal}
                className="flex-1 md:flex-none px-6 py-3 bg-white/10 backdrop-blur border border-white/30 text-white hover:bg-white/20 font-bold rounded-lg shadow-sm flex items-center justify-center gap-2 transition-all"
              >
                + Trip
              </button>
              <button 
                onClick={handleToggleSave}
                disabled={isSaving}
                className={`flex-1 md:flex-none px-6 py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2 disabled:opacity-50 ${isSaved ? 'bg-white text-red-600 shadow-sm' : 'bg-white/10 backdrop-blur border border-white/30 text-white hover:bg-white/20'}`}
              >
                {isSaving ? 'Saving...' : (isSaved ? '♥ Saved' : '♡ Save')}
              </button>
              <button onClick={() => onNavigate(`/checkout?id=${destination.id}`)} className="flex-1 md:flex-none px-6 py-3 bg-white text-stone-800 hover:bg-stone-100 font-bold rounded-lg shadow-sm flex items-center justify-center gap-2 transition-all">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky In-Page Navigation */}
      <div className="sticky top-[72px] md:top-[73px] z-40 bg-white border-b border-stone-200 shadow-sm overflow-x-auto hide-scrollbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-1">
          {tabs.map(tab => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-4 text-sm font-bold whitespace-nowrap border-b-2 transition-colors ${activeTab === tab ? 'border-green-700 text-green-800' : 'border-transparent text-stone-500 hover:text-stone-800 hover:border-stone-300'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
        
        {/* Main 2-Column Layout */}
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left Content Column */}
          <div className="lg:w-2/3 space-y-16">
            
            {/* Contextual Advisory - Show only if rating is low or we have a flag, fake it for layout here */}
            {destination.rating && parseFloat(destination.rating) < 4.0 && (
              <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl flex gap-3 items-start shadow-sm">
                <span className="text-xl mt-0.5">⚠️</span>
                <div>
                  <h3 className="font-bold text-orange-900 flex items-center gap-2">
                    Travel Advisory
                    <span className="bg-orange-200 text-orange-800 text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold">Active</span>
                  </h3>
                  <p className="text-sm text-orange-800 mt-1">Some visitors have reported difficult road conditions during monsoon season. Proceed with caution.</p>
                </div>
              </div>
            )}

            {/* Overview */}
            <section id="Overview">
              <h2 className="text-3xl font-serif text-green-950 mb-6">About {destination.name}</h2>
              <p className="text-stone-700 leading-relaxed mb-6 whitespace-pre-wrap">
                {destination.description || destination.short_description || `A beautiful and serene destination located in ${destination.district}, Jharkhand. Known for its rich natural beauty and cultural significance, it is a must-visit for travelers seeking to explore the authentic heart of India.`}
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white p-3 rounded-xl border border-stone-200 text-center shadow-sm">
                  <div className="text-lg mb-1">📍</div>
                  <div className="text-xs text-stone-500 font-medium">Location</div>
                  <div className="text-sm font-bold text-stone-900 line-clamp-1">{destination.district}</div>
                </div>
                <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white p-3 rounded-xl border border-stone-200 text-center shadow-sm">
                  <div className="text-lg mb-1">🕐</div>
                  <div className="text-xs text-stone-500 font-medium">Visit Duration</div>
                  <div className="text-sm font-bold text-stone-900">2–4 hours</div>
                </div>
                <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white p-3 rounded-xl border border-stone-200 text-center shadow-sm">
                  <div className="text-lg mb-1">🌿</div>
                  <div className="text-xs text-stone-500 font-medium">Category</div>
                  <div className="text-sm font-bold text-stone-900 line-clamp-1">{destination.categories?.[0] || 'Nature'}</div>
                </div>
                <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white p-3 rounded-xl border border-stone-200 text-center shadow-sm">
                  <div className="text-lg mb-1">🗓️</div>
                  <div className="text-xs text-stone-500 font-medium">Best Time</div>
                  <div className="text-sm font-bold text-stone-900">{destination.best_time_to_visit || 'All Year'}</div>
                </div>
                <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white p-3 rounded-xl border border-stone-200 text-center shadow-sm">
                  <div className="text-lg mb-1">🚗</div>
                  <div className="text-xs text-stone-500 font-medium">Access</div>
                  <div className="text-sm font-bold text-stone-900">Road</div>
                </div>
              </div>
            </section>

            {/* Highlights */}
            <section id="Highlights">
              <h2 className="text-2xl font-serif text-green-950 mb-6">Highlights</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white border border-stone-200 rounded-xl p-4 shadow-sm flex flex-col items-center text-center gap-2 hover:border-green-600 cursor-default">
                  <span className="text-3xl">🌅</span>
                  <span className="font-bold text-stone-800 text-sm">Scenic Views</span>
                </div>
                <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white border border-stone-200 rounded-xl p-4 shadow-sm flex flex-col items-center text-center gap-2 hover:border-green-600 cursor-default">
                  <span className="text-3xl">🌿</span>
                  <span className="font-bold text-stone-800 text-sm">Nature & Environment</span>
                </div>
                <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white border border-stone-200 rounded-xl p-4 shadow-sm flex flex-col items-center text-center gap-2 hover:border-green-600 cursor-default">
                  <span className="text-3xl">📸</span>
                  <span className="font-bold text-stone-800 text-sm">Photography Spots</span>
                </div>
                <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white border border-stone-200 rounded-xl p-4 shadow-sm flex flex-col items-center text-center gap-2 hover:border-green-600 cursor-default">
                  <span className="text-3xl">🥾</span>
                  <span className="font-bold text-stone-800 text-sm">Exploration Walk</span>
                </div>
              </div>
            </section>

            {/* Map & Coordinates */}
            <section id="Map" className="space-y-4">
              <div className="flex justify-between items-end">
                <h2 className="text-2xl font-serif text-green-950">📍 Location</h2>
                <div className="text-xs text-stone-500 font-mono flex items-center gap-2">
                  {destination.latitude || 'N/A'}, {destination.longitude || 'N/A'} 
                  <button onClick={() => copyToClipboard(`${destination.latitude}, ${destination.longitude}`)} className="hover:text-green-700 underline">Copy</button>
                </div>
              </div>
              
              <div className="h-96 bg-stone-200 rounded-2xl relative overflow-hidden shadow-sm border border-stone-200">
                <YatrenMap 
                  latitude={destination.latitude} 
                  longitude={destination.longitude} 
                  markers={destination.latitude && destination.longitude ? [{
                    lat: destination.latitude,
                    lng: destination.longitude,
                    name: destination.name,
                    district: destination.district,
                    category: destination.categories?.[0]
                  }] : []}
                />
                <div className="absolute bottom-4 right-4 flex gap-2">
                  <button onClick={() => {
                    if (destination.latitude && destination.longitude) {
                      window.open(`https://www.google.com/maps/search/?api=1&query=${destination.latitude},${destination.longitude}`, '_blank');
                    } else {
                      alert("Coordinates are not available.");
                    }
                  }} className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white text-stone-800 px-4 py-2 rounded-lg font-bold shadow-lg hover:bg-stone-50 transition-colors text-sm border border-stone-200">
                    Open in Maps
                  </button>
                </div>
              </div>
            </section>

            {/* Nearby Destinations */}
            <section id="Related">
              <div className="flex justify-between items-end mb-6">
                <h2 className="text-2xl font-serif text-green-950">Nearby Destinations</h2>
                <button onClick={() => onNavigate('/explore')} className="text-green-700 font-medium hover:underline text-sm">View All</button>
              </div>
              
              {relatedDestinations.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedDestinations.map(rel => (
                    <div key={rel.id} onClick={() => onNavigate(`/destination?id=${rel.id}`)} className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex gap-4 p-4 bg-white border border-stone-200 rounded-xl shadow-sm hover:border-green-600 cursor-pointer group">
                      <img src={getValidImageUrl(rel)} onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE }} className="w-20 h-20 rounded-lg object-cover bg-stone-200" alt={rel.name} />
                      <div className="flex-1">
                        <h3 className="font-bold text-stone-900 group-hover:text-green-700 text-sm mb-1 line-clamp-1">{rel.name}</h3>
                        <div className="text-xs text-stone-500 mb-2">
                          📍 {rel.district} {rel.distance !== undefined && `• ${rel.distance.toFixed(1)} km away`}
                        </div>
                        <div className="flex items-center gap-1 text-xs font-medium text-stone-700">⭐ {rel.rating || '4.5'}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 bg-stone-100 border border-stone-200 rounded-xl text-center text-sm text-stone-500">
                  No other destinations found nearby yet.
                </div>
              )}
            </section>

            {/* Sustainability & Eco Info */}
            <section id="Sustainability" className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white rounded-2xl border border-emerald-200 overflow-hidden shadow-sm">
              <div className="bg-emerald-50 px-6 py-4 border-b border-emerald-100 flex justify-between items-center">
                <h2 className="text-xl font-serif text-emerald-900 flex items-center gap-2">🌿 Sustainability</h2>
                <div className="bg-white px-3 py-1 rounded-full text-emerald-800 text-xs font-bold border border-emerald-200 flex items-center gap-1">
                  <span>Eco Protocol</span>
                  <span className="text-emerald-600 text-xs">Active</span>
                </div>
              </div>
              <div className="p-6">
                <div className="bg-stone-50 rounded-xl p-4">
                  <h3 className="font-bold text-stone-900 mb-2">🌱 Travel Responsibly</h3>
                  <ul className="text-sm text-stone-600 space-y-2">
                    <li className="flex gap-2"><span>•</span> Avoid littering and use designated bins</li>
                    <li className="flex gap-2"><span>•</span> Support local businesses responsibly</li>
                    <li className="flex gap-2"><span>•</span> Respect local customs and natural habitats</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Reviews */}
            <section id="Reviews">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <h2 className="text-2xl font-serif text-green-950 mb-1">⭐ Traveler Reviews</h2>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-stone-900">{reviews.length > 0 ? averageRating : '0.0'}</span>
                    <div className="text-sm text-stone-500">based on {reviews.length} verified reviews</div>
                  </div>
                </div>
              </div>
              
              {/* Write Review Form */}
              {(!currentUser || (!reviews.some(r => r.reviewer_id === currentUser.id) || editingReviewId !== null)) && (
                <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm mb-6">
                  <h3 className="font-bold text-stone-900 mb-3">{editingReviewId ? 'Edit Your Review' : 'Write a Review'}</h3>
                  <form onSubmit={handleSubmitReview} className="space-y-3">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-semibold text-stone-700">Rating:</span>
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className={`text-xl ${star <= reviewRating ? 'text-amber-500' : 'text-stone-300'}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={reviewText}
                    onChange={e => setReviewText(e.target.value)}
                    placeholder="Share your experience..."
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg p-3 text-sm focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 min-h-[80px]"
                    disabled={isSubmittingReview}
                  />
                  <div className="flex justify-end gap-2">
                    {editingReviewId && (
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        disabled={isSubmittingReview}
                        className="bg-stone-200 hover:bg-stone-300 text-stone-700 px-6 py-2 rounded-lg text-sm font-bold shadow-sm disabled:opacity-50 transition-colors"
                      >
                        Cancel
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={isSubmittingReview || !reviewText.trim()}
                      className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-lg text-sm font-bold shadow-sm disabled:opacity-50 transition-colors"
                    >
                      {isSubmittingReview ? (editingReviewId ? 'Updating...' : 'Submitting...') : (editingReviewId ? 'Update Review' : 'Submit Review')}
                    </button>
                  </div>
                </form>
              </div>
              )}

              <div className="space-y-4">
                {reviews.length === 0 ? (
                  <div className="text-center py-8 text-stone-500 bg-white border border-stone-200 rounded-xl">No reviews yet. Be the first to review!</div>
                ) : (
                  reviews.map((rev) => (
                    <div key={rev.id} className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white p-5 rounded-xl border border-stone-200 shadow-sm">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-stone-200 rounded-full flex items-center justify-center font-bold text-stone-500">
                            {rev.profiles?.full_name ? rev.profiles.full_name.charAt(0).toUpperCase() : 'A'}
                          </div>
                          <div>
                            <div className="font-bold text-stone-900 text-sm">{rev.profiles?.full_name || 'Anonymous User'}</div>
                            <div className="text-xs text-stone-500">
                              {new Date(rev.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <div className="text-sm font-bold text-amber-500">
                            {'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}
                          </div>
                          {currentUser && currentUser.id === rev.reviewer_id && (
                            <div className="flex gap-2 text-xs">
                              <button onClick={() => handleEditReviewClick(rev)} className="text-blue-600 hover:underline">Edit</button>
                              <button onClick={() => handleDeleteReview(rev.id)} className="text-red-600 hover:underline">Delete</button>
                            </div>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-stone-700 leading-relaxed whitespace-pre-wrap">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </section>

          </div>

          {/* Right Sidebar (Practical Info) */}
          <div className="lg:w-1/3">
            <div className="sticky top-[140px] space-y-6">
              
              {/* Status & Timing */}
              <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-stone-100">
                  <h3 className="font-bold text-stone-900 text-lg mb-4">Plan Your Visit</h3>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-stone-900">Timing</span>
                    <span className="text-sm text-stone-600 bg-stone-100 px-2 py-1 rounded">{destination.opening_hours || 'Sunrise to Sunset'}</span>
                  </div>
                  
                  <div className="bg-stone-50 p-3 rounded-lg flex items-center justify-between mb-2 text-sm border border-stone-100">
                    <span className="text-stone-600">Entry Fee</span>
                    <span className="font-bold text-stone-900">{destination.entry_fee ? `₹${destination.entry_fee}` : 'Free'}</span>
                  </div>

                  <div className="pt-2 border-t border-stone-100 mt-4">
                    <div className="flex justify-between text-xs text-stone-500 mb-1">
                      <span>Popularity Level</span>
                      <span className="font-bold text-green-600">Moderate</span>
                    </div>
                    <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                      <div className="w-3/5 h-full bg-green-500 rounded-full"></div>
                    </div>
                  </div>
                </div>

                {/* Weather */}
                <div className="p-5 bg-stone-50 border-b border-stone-100">
                  <h4 className="font-bold text-stone-900 text-sm mb-3">Weather</h4>
                  {weather ? (
                    <>
                      <div className="flex items-center gap-4">
                        <div className="text-3xl">{weather.condition === 'Rain' ? '🌧️' : weather.condition === 'Cloudy' ? '☁️' : '☀️'}</div>
                        <div>
                          <div className="font-bold text-stone-900">{weather.temperature}°C</div>
                          <div className="text-xs text-stone-500">{weather.condition}</div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-sm text-stone-500">{destination.latitude && destination.longitude ? 'Loading weather...' : 'Weather data unavailable'}</div>
                  )}
                </div>

                <div className="p-5 space-y-3">
                  <button onClick={() => onNavigate('/ai-planner')} className="w-full py-3 bg-stone-100 border border-stone-200 text-stone-800 hover:bg-stone-200 font-bold rounded-lg shadow-sm flex items-center justify-center gap-2 transition-colors text-sm">
                    <span>+</span> Add to Trip
                  </button>
                  <button onClick={handleGetDirections} className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg w-full py-3 bg-white border border-stone-300 hover:bg-stone-50 text-stone-700 font-bold rounded-lg shadow-sm flex items-center justify-center gap-2 text-sm">
                    🗺️ Get Directions
                  </button>
                </div>
              </div>

              {/* Facilities & Accessibility */}
              {destination.facilities && destination.facilities.length > 0 && (
                <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white rounded-2xl border border-stone-200 shadow-sm p-5">
                  <h3 className="font-bold text-stone-900 mb-4">Facilities & Accessibility</h3>
                  <div className="grid grid-cols-2 gap-y-3 text-sm">
                    {destination.facilities.map((fac: string) => (
                      <div key={fac} className="flex items-center gap-2 text-stone-700"><span>✓</span> {fac}</div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </main>

      {/* Mobile Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 p-4 pb-safe z-50 flex gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button onClick={handleOpenTripModal} className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex-1 py-3 border text-sm font-bold rounded-lg shadow-sm flex justify-center items-center gap-2 bg-white border-stone-300 text-stone-700">
          + Trip
        </button>
        <button onClick={handleToggleSave} className={`transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex-1 py-3 border text-sm font-bold rounded-lg shadow-sm flex justify-center items-center gap-2 ${isSaved ? 'bg-red-50 text-red-600 border-red-200' : 'bg-white border-stone-300 text-stone-700'}`}>
          {isSaved ? '♥ Saved' : '♡ Save'}
        </button>
        <button onClick={() => onNavigate(`/checkout?id=${destination.id}`)} className="flex-[2] py-3 bg-green-700 text-white hover:bg-green-800 font-bold rounded-lg shadow-sm flex justify-center items-center gap-2 transition-colors text-sm">
          Book Now
        </button>
      </div>

      {/* Add to Trip Modal */}
      {showTripModal && (
        <div className="fixed inset-0 bg-stone-900/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden flex flex-col max-h-[80vh]">
            <div className="p-4 border-b border-stone-100 flex justify-between items-center bg-stone-50">
              <h3 className="font-bold text-lg text-stone-900">Add to Trip</h3>
              <button onClick={() => setShowTripModal(false)} className="text-stone-400 hover:text-stone-900">✕</button>
            </div>
            <div className="p-4 space-y-3 overflow-y-auto">
              {userTrips.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-stone-500 mb-4 text-sm">You haven't created any trips yet.</p>
                  <button onClick={() => { setShowTripModal(false); onNavigate('/my-trips'); }} className="text-green-700 font-bold hover:underline text-sm">
                    Go to My Trips to create one
                  </button>
                </div>
              ) : (
                userTrips.map(trip => (
                  <button
                    key={trip.id}
                    onClick={() => handleAddToTrip(trip.id)}
                    disabled={addingToTrip === trip.id}
                    className="w-full text-left p-3 rounded-lg border border-stone-200 hover:border-green-600 hover:bg-green-50 transition-colors flex justify-between items-center"
                  >
                    <div>
                      <div className="font-bold text-stone-900 text-sm">{trip.name}</div>
                      <div className="text-xs text-stone-500">{new Date(trip.start_date).toLocaleDateString()}</div>
                    </div>
                    {addingToTrip === trip.id && <span className="text-xs text-green-700 font-bold">Adding...</span>}
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
