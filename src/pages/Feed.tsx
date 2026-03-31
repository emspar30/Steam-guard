import { ArrowLeft, MessageSquare, Share2, Heart, Search, Filter, MoreVertical, X, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { BottomNav } from '../components/BottomNav';

type Post = {
  id: string;
  author: string;
  authorInitials?: string;
  authorImage?: string;
  isOfficial: boolean;
  location: string;
  timeAgo: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
};

const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    author: 'City Disaster Office',
    authorInitials: 'CD',
    isOfficial: true,
    location: 'Official',
    timeAgo: '15m ago',
    content: 'Update: Evacuation centers at North High School and Community Center are now open. Please proceed calmly if you are in the red zones. Bring essential documents and 3 days of supplies.',
    likes: 124,
    comments: 18,
  },
  {
    id: '2',
    author: 'Mark Johnson',
    authorImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80',
    isOfficial: false,
    location: 'Downtown Area',
    timeAgo: '42m ago',
    content: 'Water is starting to pool on 5th Avenue near the library. Avoid driving through here if possible. The drains seem blocked.',
    image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=800&q=80',
    likes: 45,
    comments: 6,
  }
];

export default function Feed() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [activeFilter, setActiveFilter] = useState('All Updates');
  const [isComposing, setIsComposing] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');

  const handlePostSubmit = () => {
    if (!newPostContent.trim()) return;

    const newPost: Post = {
      id: Date.now().toString(),
      author: 'You',
      authorInitials: 'YO',
      isOfficial: false,
      location: 'Current Location',
      timeAgo: 'Just now',
      content: newPostContent,
      likes: 0,
      comments: 0,
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
    setIsComposing(false);
  };

  const filteredPosts = posts.filter(post => {
    if (activeFilter === 'All Updates') return true;
    if (activeFilter === 'Official') return post.isOfficial;
    if (activeFilter === 'Nearby') return !post.isOfficial; // Simplified for demo
    if (activeFilter === 'Photos') return !!post.image;
    return true;
  });

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
      <header className="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center p-4 justify-between max-w-md mx-auto w-full">
          <div 
            onClick={() => navigate(-1)}
            className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer transition-colors"
          >
            <ArrowLeft size={24} />
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center">Community Feed</h2>
          <div className="flex size-10 items-center justify-end">
            <button className="flex items-center justify-center rounded-full size-10 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
              <Filter size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-md mx-auto overflow-y-auto pb-24">
        <div className="p-4">
          <div className="relative mb-6">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
              <Search size={18} />
            </div>
            <input 
              type="text" 
              placeholder="Search updates, locations..." 
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar mb-6 pb-1">
            {['All Updates', 'Official', 'Nearby', 'Photos'].map((filter) => (
              <button 
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeFilter === filter 
                    ? 'bg-primary text-white' 
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredPosts.map(post => (
              <div key={post.id} className="bg-white dark:bg-slate-900/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {post.authorImage ? (
                      <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden shrink-0">
                        <img src={post.authorImage} alt={post.author} className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="size-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-sm shrink-0">
                        {post.authorInitials}
                      </div>
                    )}
                    <div>
                      <p className="font-bold text-sm">{post.author}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        {post.isOfficial && <span className="text-blue-500">✓ Official</span>}
                        {post.isOfficial ? ' • ' : ''}
                        {!post.isOfficial && `${post.location} • `}
                        {post.timeAgo}
                      </p>
                    </div>
                  </div>
                  <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                    <MoreVertical size={18} />
                  </button>
                </div>
                
                <p className="text-sm text-slate-700 dark:text-slate-300 mb-3 leading-relaxed">
                  {post.content}
                </p>
                
                {post.image && (
                  <div className="rounded-xl overflow-hidden mb-3 aspect-video bg-slate-100 dark:bg-slate-800">
                    <img src={post.image} alt="Post attachment" className="w-full h-full object-cover" />
                  </div>
                )}
                
                <div className="flex items-center gap-6 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/50 text-slate-500">
                  <button className="flex items-center gap-1.5 text-xs hover:text-primary transition-colors">
                    <Heart size={16} /> {post.likes}
                  </button>
                  <button className="flex items-center gap-1.5 text-xs hover:text-primary transition-colors">
                    <MessageSquare size={16} /> {post.comments}
                  </button>
                  <button className="flex items-center gap-1.5 text-xs hover:text-primary transition-colors ml-auto">
                    <Share2 size={16} /> Share
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Compose Post Overlay */}
      {isComposing && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom-10 fade-in duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">New Update</h3>
              <button 
                onClick={() => setIsComposing(false)}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <textarea
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              placeholder="What's the situation in your area?"
              className="w-full h-32 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none mb-4"
              autoFocus
            />
            
            <div className="flex justify-end">
              <button 
                onClick={handlePostSubmit}
                disabled={!newPostContent.trim()}
                className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-full font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
              >
                <Send size={16} />
                Post Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Button for new post */}
      <button 
        onClick={() => setIsComposing(true)}
        className="fixed bottom-24 right-6 size-14 bg-primary text-white rounded-full shadow-lg shadow-primary/30 flex items-center justify-center hover:bg-primary/90 transition-transform active:scale-95 z-20"
      >
        <MessageSquare size={24} />
      </button>

      <BottomNav />
    </div>
  );
}
