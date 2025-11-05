import React from "react";
import { StyleSheet, Text, View, Image, FlatList, TouchableOpacity } from "react-native";
import { LargeList } from "../../src";
import { MediaWrapper } from "../../src";
import Video from "react-native-video";

export class VideoBannerExample extends React.Component {
  static navigationOptions = {
    title: "VideoBannerExample",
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
          // Banner item at the first position
          { type: "banner", data: this._getBannerData() },
          // Video items
          { type: "video", id: 1, url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", title: "Big Buck Bunny" },
          { type: "video", id: 2, url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4", title: "Elephants Dream" },
          { type: "video", id: 3, url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", title: "For Bigger Blazes" },
        ],
      },
    ];
  };

  _getBannerData = () => {
    return [
      { id: 1, image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=300" },
      { id: 2, image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300" },
      { id: 3, image: "https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?w=300" },
    ];
  };

  _heightForIndexPath = ({ section, row }) => {
    const item = this._getData()[section].items[row];
    if (item.type === "banner") {
      return 200;
    } else if (item.type === "video") {
      return 400;
    }
    return 100;
  };

  _renderIndexPath = ({ section, row }, mediaWrapperParam) => {
    const item = this._getData()[section].items[row];

    if (item.type === "banner") {
      return this._renderBanner(item.data);
    } else if (item.type === "video") {
      return this._renderVideoItem(item, mediaWrapperParam);
    }

    return null;
  };

  _renderBanner = (bannerData) => {
    return (
      <View style={styles.bannerContainer}>
        <FlatList
          data={bannerData}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <Image
              style={styles.bannerImage}
              source={{ uri: item.image }}
              resizeMode="cover"
            />
          )}
          keyExtractor={(item) => item.id.toString()}
        />
      </View>
    );
  };

  _renderVideoItem = (item, mediaWrapperParam) => {
    const isLiked = this.state.likedItems[item.id] || false;
    const commentCount = this.state.comments[item.id] || 0;

    return (
      <View style={styles.videoItem}>
        <MediaWrapper
          style={styles.mediaWrapper}
          mediaWrapperParam={mediaWrapperParam}
          renderLoading={() => (
            <View style={styles.loadingContainer}>
              <Text>Loading...</Text>
            </View>
          )}
          loadEndFunc="onLoad"
        >
          <Video
            source={{ uri: item.url }}
            style={styles.video}
            controls
            resizeMode="contain"
            onLoad={() => console.log("Video loaded")}
          />
        </MediaWrapper>
        <Text style={styles.videoTitle}>{item.title}</Text>
        <View style={styles.interactionBar}>
          <TouchableOpacity
            style={styles.interactionButton}
            onPress={() => this._toggleLike(item.id)}
          >
            <Text style={[styles.interactionText, isLiked && styles.likedText]}>
              {isLiked ? "❤️ Liked" : "🤍 Like"}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.interactionButton}
            onPress={() => this._addComment(item.id)}
          >
            <Text style={styles.interactionText}>
              💬 Comment ({commentCount})
            </Text>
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
    padding: 16,
  },
  mediaWrapper: {
    width: "100%",
    height: 300,
    backgroundColor: "#000",
  },
  video: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  videoTitle: {
    fontSize: 18,
    fontWeight: "bold",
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
    fontSize: 16,
  },
  likedText: {
    color: "red",
  },
});
