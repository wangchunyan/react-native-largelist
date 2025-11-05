/*
 * @Author: 石破天惊
 * @email: shanshang130@gmail.com
 * @Date: 2021-07-29 17:30:00
 * @LastEditTime: 2021-07-29 17:30:00
 * @LastEditors: 石破天惊
 * @Description: 视频列表示例，包含横向滚动banner、视频播放、点赞和评论功能
 */

import React from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View, Dimensions } from "react-native";
import { LargeList } from "../../src";
import Video from "react-native-video";

const { width } = Dimensions.get("window");
const bannerWidth = width;
const bannerHeight = 200;
const videoHeight = 250;

// 模拟数据
const banners = [
  { id: 1, image: "https://images.unsplash.com/photo-1624916888351-a18f955a1b93?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=200&ixid=MnwxfDB8MXxyYW5kb218MHx8fHx8fHx8MTYyNzQ0NTE1Nw&ixlib=rb-1.2.1&q=80&w=300" },
  { id: 2, image: "https://images.unsplash.com/photo-1626743702655-543c7789cd4d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=200&ixid=MnwxfDB8MXxyYW5kb218MHx8fHx8fHx8MTYyNzQ0NTI4MQ&ixlib=rb-1.2.1&q=80&w=300" },
  { id: 3, image: "https://images.unsplash.com/flagged/photo-1625836014110-880aae477f2b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=200&ixid=MnwxfDB8MXxyYW5kb218MHx8fHx8fHx8MTYyNzQ0NTI5NQ&ixlib=rb-1.2.1&q=80&w=300" },
];

const videoData = [
  { id: 1, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", title: "Big Buck Bunny", likes: 1234, comments: 567 },
  { id: 2, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4", title: "Elephants Dream", likes: 5678, comments: 901 },
  { id: 3, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", title: "For Bigger Blazes", likes: 9012, comments: 345 },
  { id: 4, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", title: "For Bigger Escapes", likes: 3456, comments: 789 },
  { id: 5, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4", title: "For Bigger Fun", likes: 7890, comments: 123 },
];

export class VideoListExample extends React.Component {
  static navigationOptions = {
    title: "VideoListExample",
  };

  state = {
    data: [
      { items: ["banner"] }, // 第一行是banner
      ...videoData.map(item => ({ items: [item] })), // 后面是视频列表
    ],
    likes: {},
    comments: {},
  };

  // 渲染横向滚动banner
  _renderBanner = () => {
    return (
      <View style={styles.bannerContainer}>
        <FlatList
          data={banners}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          renderItem={({ item }) => (
            <Image
              key={item.id}
              style={styles.bannerImage}
              source={{ uri: item.image }}
              resizeMode="cover"
            />
          )}
        />
      </View>
    );
  };

  // 渲染视频项
  _renderVideoItem = ({ section, row }, mediaWrapperParam) => {
    const item = this.state.data[section].items[row];
    if (section === 0) {
      // 第一行是banner
      return this._renderBanner();
    }

    const isLiked = this.state.likes[item.id] || false;
    const likeCount = this.state.likes[item.id] ? item.likes + 1 : item.likes;
    const commentCount = this.state.comments[item.id] || item.comments;

    return (
      <View style={styles.videoContainer}>
        <Text style={styles.videoTitle}>{item.title}</Text>
        <Video
          source={{ uri: item.videoUrl }}
          style={styles.video}
          controls
          resizeMode="contain"
          paused={false}
        />
        <View style={styles.interactionContainer}>
          <TouchableOpacity
            style={styles.interactionButton}
            onPress={() => this._toggleLike(item.id)}
          >
            <Text style={[styles.interactionText, isLiked && styles.likedText]}>
              {isLiked ? "❤️" : "🤍"} {likeCount}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.interactionButton}
            onPress={() => this._showComments(item.id)}
          >
            <Text style={styles.interactionText}>
              💬 {commentCount}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  // 切换点赞状态
  _toggleLike = (id) => {
    this.setState(prevState => ({
      likes: {
        ...prevState.likes,
        [id]: !prevState.likes[id],
      },
    }));
  };

  // 显示评论
  _showComments = (id) => {
    // 这里可以实现评论弹窗或跳转到评论页面
    console.log("Show comments for video", id);
  };

  // 计算行高
  _heightForIndexPath = ({ section, row }) => {
    if (section === 0) {
      // 第一行是banner
      return bannerHeight;
    }
    // 视频行高
    return videoHeight + 80;
  };

  render() {
    return (
      <LargeList
        data={this.state.data}
        heightForSection={() => 0}
        heightForIndexPath={this._heightForIndexPath}
        renderIndexPath={this._renderVideoItem}
      />
    );
  }
}

const styles = StyleSheet.create({
  bannerContainer: {
    width: width,
    height: bannerHeight,
  },
  bannerImage: {
    width: bannerWidth,
    height: bannerHeight,
  },
  videoContainer: {
    width: width,
    padding: 16,
    backgroundColor: "white",
  },
  videoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  video: {
    width: width - 32,
    height: videoHeight,
    backgroundColor: "#000",
    borderRadius: 8,
  },
  interactionContainer: {
    flexDirection: "row",
    marginTop: 12,
  },
  interactionButton: {
    marginRight: 32,
  },
  interactionText: {
    fontSize: 16,
    color: "#666",
  },
  likedText: {
    color: "red",
  },
});
