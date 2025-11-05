import React from "react";
import { StyleSheet, Text, View, Image, FlatList, TouchableOpacity } from "react-native";
import { LargeList } from "../../src";
import { MediaWrapper } from "../../src";

export class SimpleVideoExample extends React.Component {
  static navigationOptions = {
    title: "Simple Video Example",
  };

  state = {
    likedItems: {},
    comments: {},
  };

  render() {
    return (
      <LargeList
        data={this._getData()}
        heightForSection={() => 0}
        heightForIndexPath={this._heightForIndexPath}
        renderIndexPath={this._renderIndexPath}
      />
    );
  }

  _getData = () => {
    return [
      {
        items: [
          // Banner
          { type: "banner", id: 1, images: this._getBannerImages() },
          // Video items with mock video placeholders
          { 
            type: "video", 
            id: 1, 
            title: "Beautiful Nature", 
            thumbnail: "https://images.unsplash.com/photo-1501426026826-31c667bdf23d?w=600",
            user: "Nature Lover"
          },
          { 
            type: "video", 
            id: 2, 
            title: "Ocean Waves", 
            thumbnail: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=600",
            user: "Beach Life"
          },
          { 
            type: "video", 
            id: 3, 
            title: "Mountain Adventure", 
            thumbnail: "https://images.unsplash.com/photo-1500049517218-60249511432c?w=600",
            user: "Adventure Club"
          },
        ],
      },
    ];
  };

  _getBannerImages = () => {
    return [
      { id: 1, url: "https://images.unsplash.com/photo-1501426026826-31c667bdf23d?w=300" },
      { id: 2, url: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=300" },
      { id: 3, url: "https://images.unsplash.com/photo-1500049517218-60249511432c?w=300" },
    ];
  };

  _heightForIndexPath = ({ section, row }) => {
    const item = this._getData()[section].items[row];
    if (item.type === "banner") {
      return 200;
    } else if (item.type === "video") {
      return 450;
    }
    return 100;
  };

  _renderIndexPath = ({ section, row }, mediaWrapperParam) => {
    const item = this._getData()[section].items[row];

    if (item.type === "banner") {
      return this._renderBanner(item);
    } else if (item.type === "video") {
      return this._renderVideoItem(item, mediaWrapperParam);
    }

    return null;
  };

  _renderBanner = (bannerItem) => {
    return (
      <View style={styles.bannerContainer}>
        <FlatList
          data={bannerItem.images}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <Image
              style={styles.bannerImage}
              source={{ uri: item.url }}
              resizeMode="cover"
            />
          )}
          keyExtractor={(item) => item.id.toString()}
        />
      </View>
    );
  };

  _renderVideoItem = (videoItem, mediaWrapperParam) => {
    const isLiked = this.state.likedItems[videoItem.id] || false;
    const commentCount = this.state.comments[videoItem.id] || 0;

    return (
      <View style={styles.videoItem}>
        <Text style={styles.userName}>{videoItem.user}</Text>
        
        <MediaWrapper
          style={styles.mediaWrapper}
          mediaWrapperParam={mediaWrapperParam}
          renderLoading={() => (
            <View style={styles.loadingContainer}>
              <Text>Loading Video...</Text>
            </View>
          )}
          loadEndFunc="onLoad"
        >
          <View style={styles.videoPlaceholder}>
            <Image
              style={styles.videoThumbnail}
              source={{ uri: videoItem.thumbnail }}
              resizeMode="cover"
            />
            <View style={styles.playButton}>
              <Text style={styles.playButtonText}>▶️</Text>
            </View>
          </View>
        </MediaWrapper>

        <Text style={styles.videoTitle}>{videoItem.title}</Text>

        <View style={styles.interactionBar}>
          <TouchableOpacity
            style={styles.interactionButton}
            onPress={() => this._toggleLike(videoItem.id)}
          >
            <Text style={[styles.interactionText, isLiked && styles.likedText]}>
              {isLiked ? "❤️ Liked" : "🤍 Like"}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.interactionButton}
            onPress={() => this._addComment(videoItem.id)}
          >
            <Text style={styles.interactionText}>
              💬 Comment ({commentCount})
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.interactionButton}
            onPress={() => console.log("Share")}
          >
            <Text style={styles.interactionText}>📤 Share</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  _toggleLike = (id) => {
    this.setState((prevState) => ({
      likedItems: {
        ...prevState.likedItems,
        [id]: !prevState.likedItems[id],
      },
    }));
  };

  _addComment = (id) => {
    this.setState((prevState) => ({
      comments: {
        ...prevState.comments,
        [id]: (prevState.comments[id] || 0) + 1,
      },
    }));
  };
}

const styles = StyleSheet.create({
  bannerContainer: {
    height: 200,
    width: "100%",
  },
  bannerImage: {
    width: 300,
    height: 200,
    marginHorizontal: 8,
  },
  videoItem: {
    padding: 12,
    backgroundColor: "white",
    marginBottom: 8,
  },
  userName: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
  },
  mediaWrapper: {
    width: "100%",
    height: 300,
    backgroundColor: "#000",
  },
  videoPlaceholder: {
    flex: 1,
    position: "relative",
  },
  videoThumbnail: {
    flex: 1,
  },
  playButton: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -30 }, { translateY: -30 }],
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  playButtonText: {
    fontSize: 30,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  videoTitle: {
    fontSize: 16,
    marginTop: 12,
  },
  interactionBar: {
    flexDirection: "row",
    marginTop: 12,
  },
  interactionButton: {
    marginRight: 24,
  },
  interactionText: {
    fontSize: 14,
  },
  likedText: {
    color: "red",
  },
});
