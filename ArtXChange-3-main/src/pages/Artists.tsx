import React, { useState } from 'react';
import { User, Trophy, Heart, Calendar, Search, Filter, TrendingUp } from 'lucide-react';
import { mockArtists, mockArtworks } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export const Artists: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('votes');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const sortOptions = [
    { value: 'votes', label: 'Highest Votes' },
    { value: 'recent', label: 'Most Recent' },
    { value: 'artworks', label: 'Most Artworks' },
    { value: 'name', label: 'Artist Name' }
  ];

  const categories = ['all', 'Urban', 'Nature', 'Abstract', 'Portrait', 'Digital', 'Traditional'];

  const filteredArtists = mockArtists
    .filter(artist => {
      const matchesSearch = artist.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || artist.categories.includes(categoryFilter);
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'votes':
          return b.totalVotes - a.totalVotes;
        case 'recent':
          return new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime();
        case 'artworks':
          return b.artworks.length - a.artworks.length;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-6 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white font-serif">Featured Artists</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Meet the talented creators who shape Berlin's digital art landscape through their innovative contributions to our community platform.
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8 bg-gray-800 border-gray-700" elevated>
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-300" />
              <h3 className="text-lg font-semibold text-white font-serif">Filter Artists</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                placeholder="Search artists..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={<Search className="w-5 h-5" />}
              />

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300 font-serif">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-transparent transition-all duration-200 bg-gray-700 text-white hover:border-gray-500"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300 font-serif">Category</label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-transparent transition-all duration-200 bg-gray-700 text-white hover:border-gray-500"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </Card>

        {/* Results Summary */}
        <div className="mb-8">
          <p className="text-gray-300">
            Showing <span className="font-semibold">{filteredArtists.length}</span> of <span className="font-semibold">{mockArtists.length}</span> artists
          </p>
        </div>

        {/* Artist Profiles */}
        <div className="space-y-8">
          {filteredArtists.map((artist, index) => (
            <Card key={artist.id} padding="lg" className="animate-slide-up bg-gray-800 border-gray-700" style={{ animationDelay: `${index * 0.1}s` }} elevated>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Artist Info */}
                <div className="space-y-6">
                  <div className="text-center lg:text-left">
                    <div className="w-28 h-28 bg-gradient-to-br from-gray-800 to-gray-600 rounded-2xl flex items-center justify-center mx-auto lg:mx-0 mb-4 shadow-elegant">
                      <User className="w-14 h-14 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 font-serif">{artist.name}</h2>
                    <h2 className="text-2xl font-bold text-white font-serif">{artist.name}</h2>
                    <p className="text-gray-300 mt-2 leading-relaxed">{artist.bio}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center bg-gray-700 rounded-xl p-4">
                      <div className="text-2xl font-bold text-white font-serif">{artist.artworks.length}</div>
                      <div className="text-sm text-gray-300">Artworks</div>
                    </div>
                    <div className="text-center bg-gray-700 rounded-xl p-4">
                      <div className="text-2xl font-bold text-white font-serif">{artist.totalVotes}</div>
                      <div className="text-sm text-gray-300">Total Votes</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-300">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>Joined {new Date(artist.joinDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {artist.categories.map(category => (
                        <span key={category} className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded-full">
                          {category}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Artist's Artworks */}
                <div className="lg:col-span-2">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-white font-serif flex items-center">
                      <Trophy className="w-5 h-5 mr-2 text-gray-300" />
                      Recent Artworks
                    </h3>
                    {artist.totalVotes > 200 && (
                      <div className="flex items-center space-x-1 text-xs text-gray-300 bg-gray-700 px-2 py-1 rounded-full">
                        <TrendingUp className="w-3 h-3" />
                        <span>Top Artist</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {artist.artworks.slice(0, 2).map((artwork) => (
                      <div key={artwork.id} className="group cursor-pointer">
                        <div className="aspect-w-16 aspect-h-12 mb-3">
                          <img
                            src={artwork.imageUrl}
                            alt={artwork.title}
                            className="w-full h-48 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300 shadow-sm"
                          />
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-semibold text-white group-hover:text-gray-300 transition-colors font-serif">
                            {artwork.title}
                          </h4>
                          <p className="text-sm text-gray-300 line-clamp-2">{artwork.description}</p>
                          <div className="flex items-center justify-between text-sm text-gray-400">
                            <div className="flex items-center">
                              <Heart className="w-4 h-4 mr-1" />
                              <span>{artwork.votes} votes</span>
                            </div>
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              <span>{new Date(artwork.createdAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Community Stats */}
        <Card className="mt-16 bg-gray-800 border-gray-700" elevated>
          <div className="text-center space-y-6">
            <h3 className="text-3xl font-bold text-white font-serif">Community Impact</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="space-y-2">
                <div className="text-4xl font-bold text-white font-serif">{mockArtworks.length}</div>
                <div className="text-gray-300">Total Artworks</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-white font-serif">{mockArtists.length}</div>
                <div className="text-gray-300">Active Artists</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-white font-serif">
                  {mockArtworks.reduce((sum, artwork) => sum + artwork.votes, 0)}
                </div>
                <div className="text-gray-300">Community Votes</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-white font-serif">12</div>
                <div className="text-gray-300">LED Displays</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};