
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Post, UserRole, User } from '../types';
import { Heart, MessageCircle, Share2, Briefcase, Map as RoadmapIcon, Link as LinkIcon, Image as ImageIcon, Video as VideoIcon, X, Send, MoreHorizontal } from 'lucide-react';

const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    authorId: '101',
    authorName: 'Sarah J.',
    authorRole: UserRole.ALUMNI,
    authorAvatar: 'https://picsum.photos/seed/sarah/100',
    content: 'Just published a full roadmap on how I went from Stanford CS to a Lead role at Meta. Check it out if you are interested in Backend Engineering!',
    timestamp: '2h ago',
    type: 'roadmap',
    title: 'Meta Backend Career Path',
    tags: ['CS', 'Alumni', 'Career']
  },
  {
    id: '2',
    authorId: '102',
    authorName: 'TechCorp Careers',
    authorRole: UserRole.PROFESSIONAL,
    authorAvatar: 'https://picsum.photos/seed/tech/100',
    content: 'We are looking for Summer 2025 Interns! Specifically looking for students from my alma mater. Reach out with your portfolios.',
    timestamp: '4h ago',
    type: 'opportunity',
    title: 'SWE Internship - Summer 2025',
    link: '#',
    tags: ['Internship', 'Hiring'],
    mediaUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800',
    mediaType: 'image'
  },
  {
    id: '3',
    authorId: '103',
    authorName: 'Michael Chen',
    authorRole: UserRole.STUDENT,
    authorAvatar: 'https://picsum.photos/seed/mike/100',
    content: 'Finished my AWS Solutions Architect certification today! Huge thanks to the alumni mentors who pointed me to the right study materials.',
    timestamp: '8h ago',
    type: 'general',
    tags: ['Achievement', 'AWS']
  }
];

const Feed: React.FC<{ user: User }> = ({ user }) => {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [filter, setFilter] = useState<'all' | 'opportunities' | 'roadmaps'>('all');
  const [newPostContent, setNewPostContent] = useState('');
  const [selectedMedia, setSelectedMedia] = useState<{ url: string; type: 'image' | 'video' } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const type = file.type.startsWith('video') ? 'video' : 'image';
      setSelectedMedia({ url, type });
    }
  };

  const clearMedia = () => {
    if (selectedMedia) {
      URL.revokeObjectURL(selectedMedia.url);
      setSelectedMedia(null);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handlePost = () => {
    if (!newPostContent.trim() && !selectedMedia) return;

    const newPost: Post = {
      id: Date.now().toString(),
      authorId: user.id,
      authorName: user.name,
      authorRole: user.role,
      authorAvatar: user.avatar,
      content: newPostContent,
      timestamp: 'Just now',
      type: 'general',
      mediaUrl: selectedMedia?.url,
      mediaType: selectedMedia?.type
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
    setSelectedMedia(null);
  };

  const filteredPosts = posts.filter(post => {
    if (filter === 'all') return true;
    if (filter === 'opportunities') return post.type === 'opportunity';
    if (filter === 'roadmaps') return post.type === 'roadmap';
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Create Post Header */}
      <div className="glass-card rounded-[2.5rem] p-8 transition-all hover:border-zinc-800">
        <div className="flex gap-6 mb-6">
          <img src={user.avatar} className="w-14 h-14 rounded-2xl grayscale object-cover" alt="" />
          <div className="flex-1">
            <textarea 
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              placeholder="What's happening at your college?" 
              className="w-full bg-transparent border-none resize-none focus:ring-0 text-xl font-medium placeholder:text-zinc-700 min-h-[100px]"
            />
            
            <AnimatePresence>
              {selectedMedia && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="relative mt-4 group overflow-hidden rounded-[2rem]"
                >
                  <button 
                    onClick={clearMedia}
                    className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black backdrop-blur-md rounded-full text-white transition-all scale-0 group-hover:scale-100"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  {selectedMedia.type === 'image' ? (
                    <img src={selectedMedia.url} className="w-full h-auto max-h-[400px] object-cover" alt="Preview" />
                  ) : (
                    <video src={selectedMedia.url} className="w-full max-h-[400px]" controls />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <input type="file" ref={fileInputRef} className="hidden" accept="image/*,video/*" onChange={handleFileChange} />

        <div className="flex justify-between items-center border-t border-zinc-900/50 pt-6">
          <div className="flex gap-4">
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="group p-3 bg-zinc-900/50 hover:bg-orange-600 rounded-2xl transition-all"
            >
              <ImageIcon className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" />
            </button>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="group p-3 bg-zinc-900/50 hover:bg-blue-600 rounded-2xl transition-all"
            >
              <VideoIcon className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" />
            </button>
            <button className="group p-3 bg-zinc-900/50 hover:bg-emerald-600 rounded-2xl transition-all">
              <RoadmapIcon className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" />
            </button>
          </div>
          <button 
            onClick={handlePost}
            disabled={!newPostContent.trim() && !selectedMedia}
            className="bg-orange-600 text-white disabled:opacity-30 disabled:grayscale px-10 py-3.5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/10 active:scale-95"
          >
            Send Post
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-6 sticky top-[72px] z-20 bg-black/50 backdrop-blur-xl py-4 -mx-2 px-2 border-b border-zinc-900/50">
        {(['all', 'opportunities', 'roadmaps'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-xs font-black uppercase tracking-[0.2em] transition-all relative py-2 ${
              filter === f ? 'text-white' : 'text-zinc-600 hover:text-zinc-400'
            }`}
          >
            {f}
            {filter === f && (
              <motion.div layoutId="activeFilter" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-orange-600" />
            )}
          </button>
        ))}
      </div>

      {/* Post List */}
      <div className="space-y-6">
        <AnimatePresence initial={false}>
          {filteredPosts.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              layout
              className="glass-card border border-zinc-900/50 p-8 rounded-[2.5rem] group hover:border-zinc-800 transition-all duration-500"
            >
              <div className="flex gap-6">
                <div className="flex flex-col items-center gap-4">
                  <img src={post.authorAvatar} className="w-14 h-14 rounded-2xl grayscale hover:grayscale-0 transition-all cursor-pointer" alt="" />
                  <div className="w-px flex-1 bg-gradient-to-b from-zinc-800 to-transparent" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="font-black text-lg tracking-tight uppercase group-hover:text-orange-600 transition-colors">{post.authorName}</h4>
                      <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                        <span>{post.authorRole}</span>
                        <span className="w-1 h-1 bg-zinc-700 rounded-full" />
                        <span>{post.timestamp}</span>
                      </div>
                    </div>
                    <button className="p-2 text-zinc-700 hover:text-white transition-colors">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-zinc-400 text-lg leading-relaxed mb-6 font-medium">{post.content}</p>

                  {/* Media Content */}
                  {post.mediaUrl && (
                    <div className="mb-6 rounded-[2rem] overflow-hidden border border-zinc-900 bg-zinc-950">
                      {post.mediaType === 'image' ? (
                        <img src={post.mediaUrl} className="w-full h-auto object-cover max-h-[600px] group-hover:scale-[1.02] transition-transform duration-700" alt="Post content" />
                      ) : (
                        <video src={post.mediaUrl} className="w-full" controls />
                      )}
                    </div>
                  )}

                  {/* Attachment Styles */}
                  {post.type === 'roadmap' && (
                    <div className="bg-orange-600/5 border border-orange-600/10 rounded-3xl p-6 mb-6 flex items-center justify-between group/roadmap hover:bg-orange-600/10 transition-all">
                      <div className="flex items-center gap-5">
                        <div className="w-14 h-14 bg-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-600/20">
                          <RoadmapIcon className="text-white w-7 h-7" />
                        </div>
                        <div>
                          <p className="font-black text-sm uppercase tracking-tight">{post.title}</p>
                          <p className="text-[10px] text-orange-600 font-black uppercase tracking-widest mt-1">View Career Blueprint</p>
                        </div>
                      </div>
                      <button className="bg-white text-black text-xs font-black uppercase tracking-widest px-6 py-3 rounded-full hover:bg-orange-600 hover:text-white transition-all active:scale-95">
                        Enroll
                      </button>
                    </div>
                  )}

                  {post.type === 'opportunity' && (
                    <div className="bg-white/5 border border-white/5 rounded-3xl p-6 mb-6 flex items-center justify-between hover:bg-white/10 transition-all">
                      <div className="flex items-center gap-5">
                        <div className="w-14 h-14 bg-white text-black rounded-2xl flex items-center justify-center">
                          <Briefcase className="w-7 h-7" />
                        </div>
                        <div>
                          <p className="font-black text-sm uppercase tracking-tight">{post.title}</p>
                          <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mt-1">Direct Alumni Referral</p>
                        </div>
                      </div>
                      <LinkIcon className="w-5 h-5 text-zinc-600 group-hover:text-white transition-colors" />
                    </div>
                  )}

                  <div className="flex gap-8 mt-6 pt-6 border-t border-zinc-900/30">
                    <button className="flex items-center gap-2.5 text-zinc-600 hover:text-red-500 font-black text-xs uppercase tracking-widest transition-all">
                      <Heart className="w-5 h-5" />
                      <span>24</span>
                    </button>
                    <button className="flex items-center gap-2.5 text-zinc-600 hover:text-blue-500 font-black text-xs uppercase tracking-widest transition-all">
                      <MessageCircle className="w-5 h-5" />
                      <span>12</span>
                    </button>
                    <button className="flex items-center gap-2.5 text-zinc-600 hover:text-white font-black text-xs uppercase tracking-widest transition-all ml-auto">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Feed;
