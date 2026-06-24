import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, FlatList } from 'react-native';
import { usePostFiltersContext } from '../context/PostFiltersContext';
import PostCard from '../components/PostCard';
import Entry from '../components/Entry';

const PostListScreen = () => {
    const { nameFilter, posts, loading, error, setNameFilter, fetchPosts } = usePostFiltersContext();

    useEffect(() => { fetchPosts(); }, []);

    if (loading) return <ActivityIndicator style={{ flex: 1 }} />;
    if (error) return <Text>{error}</Text>;
    return (
        <FlatList
            data={posts}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
                <PostCard
                    post={item}
                />
            )}
            ListHeaderComponent={Entry} 
        />
    );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default PostListScreen;