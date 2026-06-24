import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { Post } from '../types/post';
import { getPosts } from '../api/posts';

interface PostFiltersContextType {
  nameFilter: string;
  posts: Post[];
  loading: boolean;
  error: string | null;
  setNameFilter: (name: string) => void;
  fetchPosts: () => Promise<void>;
}

const PostFiltersCtx = createContext<PostFiltersContextType | undefined>(undefined);

export const PostFiltersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [nameFilter, setNameFilter] = useState('');
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPosts();
      setPosts(data);
    } catch {
      setError('Failed to load posts');
    } finally {
      setLoading(false);
    }
  }, []);
  
  const value = useMemo(
    () => ({
      nameFilter,
      posts: posts.filter(p => p.title.toLowerCase().includes(nameFilter.toLowerCase()) || p.body.toLowerCase().includes(nameFilter.toLowerCase())),
      loading,
      error,
      setNameFilter,
      fetchPosts,
    }),
    [nameFilter, posts, loading, error, fetchPosts]
  );

  return (
    <PostFiltersCtx.Provider value={value}>
        {children}
    </PostFiltersCtx.Provider>
    );
};

export const usePostFiltersContext = () => {
  const ctx = useContext(PostFiltersCtx);
  if (!ctx) throw new Error('usePostFiltersContext must be used inside PostFiltersProvider');
  return ctx;
};


