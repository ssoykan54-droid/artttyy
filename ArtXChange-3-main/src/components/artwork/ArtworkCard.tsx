import React, { useState, useEffect } from 'react';
import { Heart, User, Calendar, MapPin, Check } from 'lucide-react';
import { Artwork } from '../../types';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { DonateButton } from '../ui/DonateButton';

interface ArtworkCardProps {
  artwork: Artwork;
  onVote?: (id: string) => void;
  showVoteButton?: boolean;
  showArtist?: boolean;
  showLocation?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const ArtworkCard: React.FC<ArtworkCardProps> = ({
  artwork,
  onVote,
  showVoteButton = true,
  showArtist = true,
  showLocation = false,
  size = 'md'
}) => {
  const [hasVoted, setHasVoted] = useState(false);
  const [isVoting, setIsVoting] = useState(false);
  const [showVoteConfirmation, setShowVoteConfirmation] = useState(false);

  useEffect(() => {
    // Check if user has already voted for this artwork (using localStorage as IP simulation)
    const votedArtworks = JSON.parse(localStorage.getItem('votedArtworks') || '[]');
    setHasVoted(votedArtworks.includes(artwork.id));
  }, [artwork.id]);

  const handleVote = async () => {
    if (hasVoted || isVoting) return;

    setIsVoting(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Store vote in localStorage (simulating IP-based voting)
    const votedArtworks = JSON.parse(localStorage.getItem('votedArtworks') || '[]');
    votedArtworks.push(artwork.id);
    localStorage.setItem('votedArtworks', JSON.stringify(votedArtworks));
    
    setHasVoted(true);
    setIsVoting(false);
    setShowVoteConfirmation(true);
    onVote?.(artwork.id);

    // Hide confirmation after 3 seconds
    setTimeout(() => setShowVoteConfirmation(false), 3000);
  };

  const imageHeights = {
    sm: 'h-40 sm:h-48',
    md: 'h-48 sm:h-64',
    lg: 'h-64 sm:h-80'
  };

  return (
    <Card hover className="overflow-hidden group">
      <div className="relative mb-4">
        <img
          src={artwork.imageUrl}
          alt={artwork.title}
          className={`w-full ${imageHeights[size]} object-cover rounded-lg group-hover:scale-105 transition-transform duration-500`}
        />
        {artwork.featured && (
          <div className="absolute top-3 right-3 bg-gray-900 text-white px-2 py-1 rounded-full text-xs font-medium">
            Featured
          </div>
        )}
        {showVoteConfirmation && (
          <div className="absolute inset-0 bg-gray-900/80 rounded-lg flex items-center justify-center animate-fade-in">
            <div className="bg-white rounded-lg p-4 flex items-center space-x-2 shadow-elegant">
              <Check className="w-5 h-5 text-gray-700" />
              <span className="text-gray-900 font-medium">Vote Recorded!</span>
            </div>
          </div>
        )}
      </div>
      
      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 font-serif group-hover:text-gray-700 transition-colors">
            {artwork.title}
          </h3>
          {showArtist && (
            <div className="flex items-center text-sm text-gray-600 mt-1">
              <User className="w-4 h-4 mr-1 flex-shrink-0" />
              <span className="font-medium truncate">{artwork.artistName}</span>
            </div>
          )}
          {showLocation && artwork.displayLocation && (
            <div className="flex items-center text-sm text-gray-500 mt-1">
              <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
              <span className="truncate">Currently at {artwork.displayLocation}</span>
            </div>
          )}
        </div>

        <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
          {artwork.description}
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center space-x-3 sm:space-x-4 text-sm text-gray-500">
            <div className="flex items-center">
              <Heart className="w-4 h-4 mr-1" />
              <span className="font-medium">{artwork.votes}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">{new Date(artwork.createdAt).toLocaleDateString()}</span>
              <span className="sm:hidden">{new Date(artwork.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
            </div>
          </div>

          {showVoteButton && (
            <Button
              size="sm"
              variant={hasVoted ? "ghost" : "outline"}
              icon={hasVoted ? Check : Heart}
              onClick={handleVote}
              disabled={hasVoted || isVoting}
              className={`transition-all duration-200 ${
                hasVoted 
                  ? 'text-gray-600 cursor-default' 
                  : 'hover:bg-gray-900 hover:text-white hover:border-gray-900'
              }`}
            >
              {isVoting ? 'Voting...' : hasVoted ? 'Voted' : 'Vote'}
            </Button>
          )}
          
          <DonateButton
            artistId={artwork.artistEmail}
            artistName={artwork.artistName}
            artworkId={artwork.id}
            artworkTitle={artwork.title}
          />
        </div>

        {hasVoted && !showVoteConfirmation && (
          <div className="text-center">
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
              <Check className="w-3 h-3 mr-1" />
              Already voted
            </span>
          </div>
        )}
      </div>
    </Card>
  );
};